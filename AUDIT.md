
# Twiga Study Planner — Context Performance Audit

## 1. Original Architecture

The application uses React Context API, useReducer, and useEffect to manage global state.

The global state contains:
- User authentication
- Theme
- Tasks
- Subjects
- Search query
- Task filter
- Focus timer
- Study sessions

The entire state is saved to localStorage whenever it changes.

## 2. Performance Problems Identified

1. Components consuming the same Context can re-render when the provider value changes.
2. The provider creates a new `{ state, dispatch }` object on every render.
3. Date.now() is called inside the reducer, making it impure.
4. Search input is stored globally even though it is only needed by the task list.
5. The entire state is saved to localStorage after every update, including timer ticks.
6. Context does not provide built-in Redux-style action history.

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

### Search Test

React Developer Tools Profiler was used while testing task search.

| Component | Recorded render time |
|---|---:|
| TaskList | 6.9 ms |
| Dashboard | 5.5 ms |
| AppProvider | 2.8 ms |
| SubjectList | 2.5 ms |
| App | 2.1 ms |
| SessionHistory | 2.0 ms |
| Timer | 2.0 ms |

Observation: Components outside the task search feature also rendered during the search test.

### Timer Test

The timer was tested manually. It started, counted seconds, and stopped successfully.

Profiler measurements for the timer test were not captured.

## 5. Conclusion

The search test showed that updating global Context state caused several components to render, including components unrelated to task searching.

The Redux Toolkit migration will organize global state into slices, use selectors, and move temporary UI state closer to the components that need it.
