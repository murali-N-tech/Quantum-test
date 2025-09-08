import os
import time
import logging
from typing import List, Dict
import pandas as pd

# yfinance is used elsewhere in the project to download history
import yfinance as yf
from requests.exceptions import SSLError, ConnectionError

LOG = logging.getLogger(__name__)
CACHE_DIR = os.path.join(os.path.dirname(__file__), "..", "data_cache")
os.makedirs(CACHE_DIR, exist_ok=True)


def _cache_path_for(ticker: str) -> str:
    return os.path.join(CACHE_DIR, f"{ticker}.csv")


def _save_to_cache(ticker: str, df: pd.DataFrame):
    try:
        df.to_csv(_cache_path_for(ticker), index=True)
    except Exception:
        LOG.exception("Failed saving %s to cache", ticker)


def _load_from_cache(ticker: str) -> pd.DataFrame | None:
    path = _cache_path_for(ticker)
    if not os.path.exists(path):
        return None
    try:
        return pd.read_csv(path, index_col=0, parse_dates=True)
    except Exception:
        LOG.exception("Failed loading cache for %s", ticker)
        return None


def fetch_histories(
    tickers: List[str],
    period: str = "1y",
    interval: str = "1d",
    max_retries: int = 3,
    retry_backoff: float = 1.5,
    timeout: int = 30,
) -> Dict[str, pd.DataFrame]:
    """
    Download historical price series for provided tickers with retries and cache fallback.

    Returns dict: { ticker: DataFrame } . Raises RuntimeError if no valid data for any tickers.
    """
    tickers = list(dict.fromkeys(tickers))  # unique preserve order
    LOG.info("Fetching historical data for: %s", tickers)

    # Try bulk download first (faster), but still handle failures per-ticker
    last_exc = None
    try:
        for attempt in range(1, max_retries + 1):
            try:
                data = yf.download(
                    tickers,
                    period=period,
                    interval=interval,
                    group_by="ticker",
                    threads=True,
                    timeout=timeout,
                    progress=False,
                )
                # if single ticker, yfinance returns a single DataFrame with columns
                if isinstance(data, pd.DataFrame) and len(tickers) == 1:
                    return {tickers[0]: data}
                # convert grouped DataFrame to per-ticker dict
                result = {}
                if data is None or data.empty:
                    raise RuntimeError("Empty result from yfinance.download")
                # When group_by='ticker', data[ticker] returns DF if present
                for t in tickers:
                    try:
                        df = data[t] if t in data.columns.levels[0] else data.get(t)
                    except Exception:
                        # try old-style multi-index check
                        df = data[t] if (isinstance(data.columns, pd.MultiIndex) and t in data.columns.levels[0]) else None
                    # fallback when yfinance returns single-column "Close" for given ticker name
                    if df is None:
                        # try to extract Close series and build DataFrame
                        if "Close" in data.columns:
                            df = data[["Close"]].copy()
                            df.columns = pd.MultiIndex.from_product([[t], df.columns])
                        else:
                            df = None
                    if df is not None:
                        # normalize columns to single-level DataFrame with price column(s)
                        if isinstance(df.columns, pd.MultiIndex):
                            # prefer 'Close' column if present
                            if ("Close" in df.columns.get_level_values(1)):
                                close = df.xs("Close", axis=1, level=1, drop_level=False)
                                df = close.droplevel(1, axis=1)
                                df.columns = ["Close"]
                            else:
                                # flatten
                                df.columns = ["_".join(map(str, c)).strip() for c in df.columns.values]
                        result[t] = df.copy()
                # If at least one ticker has data, accept it
                if result:
                    # save each to cache
                    for k, v in result.items():
                        if not v.empty:
                            _save_to_cache(k, v)
                    return result
            except (SSLError, ConnectionError) as e:
                last_exc = e
                LOG.warning("Network/SSL error on attempt %s/%s: %s", attempt, max_retries, e)
            except Exception as e:
                last_exc = e
                LOG.warning("yfinance download attempt %s/%s failed: %s", attempt, max_retries, e)
            # backoff before retry
            time.sleep(retry_backoff ** attempt)
    except Exception as e:
        last_exc = e
        LOG.exception("Bulk download failed")

    # Bulk download failed or returned nothing usable — try per-ticker with cache fallback
    LOG.info("Bulk fetch failed, attempting per-ticker fetch with cache fallback.")
    final_result = {}
    for t in tickers:
        # try from yfinance per-ticker with retries
        fetched = None
        exc_for_t = None
        for attempt in range(1, max_retries + 1):
            try:
                df = yf.download(
                    t,
                    period=period,
                    interval=interval,
                    progress=False,
                    timeout=timeout,
                    threads=False,
                )
                if isinstance(df, pd.DataFrame) and not df.empty:
                    fetched = df
                    _save_to_cache(t, df)
                    break
            except (SSLError, ConnectionError) as e:
                exc_for_t = e
                LOG.warning("Network/SSL error for %s attempt %s: %s", t, attempt, e)
            except Exception as e:
                exc_for_t = e
                LOG.warning("Failed fetching %s attempt %s: %s", t, attempt, e)
            time.sleep(retry_backoff ** attempt)

        if fetched is None:
            # try cache
            cached = _load_from_cache(t)
            if cached is not None and not cached.empty:
                LOG.info("Using cached data for %s", t)
                final_result[t] = cached
            else:
                LOG.error("No valid data for %s (last error: %s)", t, exc_for_t or last_exc)
        else:
            final_result[t] = fetched

    if not final_result:
        # nothing usable
        raise RuntimeError(
            "Failed to fetch market data: Could not download any valid data for the given tickers. "
            "Check internet / firewall / corporate proxy, or run once with network access to seed local cache."
        )

    return final_result

# Add this compatibility wrapper so callers expecting `fetch_historical_data`
# continue to work (app.py and optimizer.py import that name).
def fetch_historical_data(tickers: List[str], period: str = "1y", interval: str = "1d", **kwargs) -> Dict[str, pd.DataFrame]:
    """
    Backwards-compatible wrapper that forwards to fetch_histories.
    Keeps both APIs working.
    """
    return fetch_histories(tickers, period=period, interval=interval, **kwargs)
