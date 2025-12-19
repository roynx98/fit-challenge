// AI Generated Code - src/utils/hocs.utils.js

/**
 * Composes multiple HOCs into a single HOC
 * @param {...Function} funcs - HOC functions to compose
 * @returns {Function} A composed HOC function
 */
export const compose = (...funcs) => {
  if (funcs.length === 0) {
    return (arg) => arg;
  }

  if (funcs.length === 1) {
    return funcs[0];
  }

  return funcs.reduce(
    (a, b) =>
      (...args) =>
        a(b(...args))
  );
};

/**
 * Creates a HOC that passes handler functions as props
 * @param {Object|Function} handlers - Object of handler functions or function that returns handlers
 * @returns {Function} A HOC that adds handlers to props
 */
export const withHandlers = (handlers) => (Component) => {
  return (props) => {
    const handlerFunctions =
      typeof handlers === 'function' ? handlers(props) : handlers;

    const boundHandlers = Object.keys(handlerFunctions).reduce((acc, key) => {
      acc[key] = (...args) => handlerFunctions[key](props)(...args);
      return acc;
    }, {});

    return <Component {...props} {...boundHandlers} />;
  };
};

/**
 * Creates a HOC that injects additional props into a component
 * @param {Object|Function} propsToAdd - Object of props or function that returns props based on current props
 * @returns {Function} A HOC that adds props to the component
 */
export const withProps = (propsToAdd) => (Component) => {
  return (props) => {
    const additionalProps =
      typeof propsToAdd === 'function' ? propsToAdd(props) : propsToAdd;

    return <Component {...props} {...additionalProps} />;
  };
};
