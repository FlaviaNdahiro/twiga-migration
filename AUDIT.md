# Twiga Study Planner — Context Performance Audit

## 1. Original Architecture

The original Twiga study planner uses React Context API, `useReducer`, and `useEffect` to manage application state.

The global state contains:
- User authentication
- Theme
- Tasks
- Subjects
- Search query
- Task filter
- Focus timer
- Study sessions

The application saves the entire state to localStorage whenever the state changes.

## 2. Performance Problems Identified

1. **Unnecessary re-renders:** Components consuming the same Context can re-render whenever the provider value changes, even when they do not need the updated state.
2. **New provider value:** The provider creates a new `{ state, dispatch }` object on every render.
3. **Impure reducer:** `Date.now()` is called inside the reducer, making the reducer impure.
4. **Search in global state:** Search input changes update the global Context, although search is only needed by the task list.
5. **Frequent persistence:** The entire state is saved to localStorage after every state update, including timer ticks.
6. **Limited debugging:** The original Context implementation does not provide Redux DevTools action history.

## 3. State Placement Review

| State | Appropriate location |
|---|---|
| Tasks | Redux |
| Subjects | Redux |
| Theme | Redux |
| Timer session data | Redux |
| Authentication | Redux |
| Search input | Local component state |
| Timer display seconds | Local component state |

## 4. Audit Measurements

Measurements will be recorded using React Developer Tools before and after the Redux migration.

| Test | Result |
|---|---|
| Search input re-renders | To be measured |
| Timer ticking re-renders | To be measured |
| Profile typing commit time | To be measured |
| LocalStorage writes during timer | To be measured |

## 5. Conclusion

The original Context implementation is suitable for a small application, but managing unrelated state in one provider can cause unnecessary re-renders and make debugging difficult. The Redux Toolkit migration will introduce clearer state organization, selectors, and improved debugging.
