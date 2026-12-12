function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      state.count = state.count + 1;
      return state;
    default:
      return state;
  }
}
