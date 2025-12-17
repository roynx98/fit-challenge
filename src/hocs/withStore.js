import { useSyncExternalStore } from "react";

export const withStore = (store, key) => (WrappedComponent) => (props) => {
  const storeData = useSyncExternalStore(store.subscribe, store.getSnapshot);

  return (
    <div>
      <WrappedComponent
        {...{ [key]: storeData, ...store.handlers, ...props }}
      />
    </div>
  );
};
