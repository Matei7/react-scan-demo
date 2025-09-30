export const initialState = {
  name: '',
  email: '',
  title: '',
  department: 'engineering',
  notifications: true,
  weeklySummary: false,
  quota: 50,
  timezone: 'UTC',
};

export function reducer(state, action) {
  switch (action.type) {
    case 'update':
      if (state[action.field] === action.value) {
        return state;
      }
      return { ...state, [action.field]: action.value };
    default:
      return state;
  }
}
