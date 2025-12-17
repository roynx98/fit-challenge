import { use } from "react";

export const withUse = (resource, key) => (WrappedComponent) => (props) => {
    const data = use(resource);

    return (
        <div>
            <WrappedComponent {...{ [key]: data, ...props}} />
        </div>
    );

}