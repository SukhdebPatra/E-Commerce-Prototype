

export const withLoading = (WrapppedComponent) => {
  return function EnhancedComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <p>Loading....</p>;
    }
    return (
      <>
        <WrapppedComponent {...props} />
      </>
    );
  };
};
