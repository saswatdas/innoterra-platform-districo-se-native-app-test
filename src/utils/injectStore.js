let store = null;

export const injectStore = _store => {
  store = _store;
};
export function getDispatch(callBack) {
  return store.dispatch(callBack);
}
export function getState() {
  return store.getState();
}
