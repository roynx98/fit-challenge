export const getUrl = (path, noFunction=false) => {
  if (noFunction) {
    return `${process.env.PUBLIC_URL}/${path}`;
  }
  return `url(${process.env.PUBLIC_URL}/${path})`;
};
