async function loadData(url) {
    const state = { data: [], isLoading: true, error: null };
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      state.data = data;
      state.isLoading = false;
      return state;
    } catch (err) {
      state.isLoading = false;
      state.error = err.message || String(err);
      return state;
    }
  }
  
  module.exports = { loadData };