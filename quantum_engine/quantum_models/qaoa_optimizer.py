from qiskit_optimization.algorithms import MinimumEigenOptimizer
from qiskit_finance.applications.optimization import PortfolioOptimization
import numpy as np
import inspect

class MinEigenSolverWrapper:
    """
    Wraps a min-eigen-solver and:
    - normalizes result.eigenstate to a numpy.ndarray/dict
    - proxies attributes/methods to the underlying solver
    - provides a supports_aux_operators property expected by MinimumEigenOptimizer
    """
    def __init__(self, solver):
        self._solver = solver

    def __getattr__(self, name):
        # Proxy everything not defined on the wrapper to the underlying solver
        return getattr(self._solver, name)

    @property
    def supports_aux_operators(self):
        # Prefer explicit attribute if present
        if hasattr(self._solver, "supports_aux_operators"):
            return bool(getattr(self._solver, "supports_aux_operators"))
        # Fallback: inspect signature to see if aux_operators parameter is accepted
        for meth_name in ("compute_minimum_eigenvalue", "compute_minimum_eigenvalue", "run"):
            meth = getattr(self._solver, meth_name, None)
            if callable(meth):
                try:
                    sig = inspect.signature(meth)
                    return "aux_operators" in sig.parameters
                except Exception:
                    continue
        return False

    def compute_minimum_eigenvalue(self, operator, aux_operators=None, **kwargs):
        """
        Call underlying solver, pass aux_operators when supported,
        normalize returned eigenstate to numpy array or dict.
        """
        # Choose method to call
        solver_call = None
        if hasattr(self._solver, "compute_minimum_eigenvalue"):
            solver_call = getattr(self._solver, "compute_minimum_eigenvalue")
        elif hasattr(self._solver, "run"):
            solver_call = getattr(self._solver, "run")
        else:
            raise AttributeError("Underlying solver has no compute_minimum_eigenvalue or run method")

        # Try to call with aux_operators if accepted, else without
        result = None
        try:
            sig = inspect.signature(solver_call)
            if "aux_operators" in sig.parameters:
                result = solver_call(operator, aux_operators=aux_operators, **kwargs)
            else:
                # call without aux_operators
                result = solver_call(operator, **kwargs)
        except TypeError:
            # Final fallback: call with positional args
            try:
                result = solver_call(operator, aux_operators)
            except Exception as ex:
                # last resort: try calling with operator only
                result = solver_call(operator)

        # Normalize eigenstate format if present
        eig = getattr(result, "eigenstate", None)
        if eig is not None:
            result.eigenstate = _normalize_eigenstate(eig)
        return result

def _normalize_eigenstate(eig):
    # already a numpy array
    if isinstance(eig, np.ndarray):
        return eig
    # qiskit Statevector
    try:
        from qiskit.quantum_info import Statevector
        if isinstance(eig, Statevector):
            return np.asarray(eig.data)
    except Exception:
        pass
    # object with .data attribute
    if hasattr(eig, "data"):
        try:
            return np.asarray(eig.data)
        except Exception:
            pass
    # dict {bitstring: amplitude} -> dense numpy array
    if isinstance(eig, dict):
        if len(eig) == 0:
            return np.array([])
        max_len = max(len(k) for k in eig.keys())
        size = 2 ** max_len
        arr = np.zeros(size, dtype=complex)
        for bitstr, amp in eig.items():
            try:
                idx = int(bitstr, 2)
            except Exception:
                continue
            arr[idx] = amp
        return arr
    # iterable of amplitudes
    try:
        return np.asarray(list(eig))
    except Exception:
        return eig

# When building the min eigen solver, wrap it:
def _build_min_eigen_solver(use_qaoa=True, reps=1):
    try:
        if use_qaoa:
            from qiskit.algorithms import QAOA
            from qiskit.utils import QuantumInstance
            from qiskit import Aer
            backend = Aer.get_backend("aer_simulator")
            qi = QuantumInstance(backend)
            solver = QAOA(quantum_instance=qi, reps=reps)
            return MinEigenSolverWrapper(solver)
    except Exception:
        pass
    # classical fallback
    from qiskit.algorithms.minimum_eigensolvers import NumPyMinimumEigensolver
    solver = NumPyMinimumEigensolver()
    return MinEigenSolverWrapper(solver)

from qiskit_optimization.algorithms import MinimumEigenOptimizer as _MinimumEigenOptimizer

# Wrap the original MinimumEigenOptimizer so calls without min_eigen_solver get a default
def MinimumEigenOptimizer(*args, **kwargs):
    if "min_eigen_solver" not in kwargs:
        kwargs["min_eigen_solver"] = _build_min_eigen_solver(use_qaoa=True, reps=1)
    return _MinimumEigenOptimizer(*args, **kwargs)