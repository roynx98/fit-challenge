export const getUrl = (path, noFunction=false) => {
  console.log(process.env.PUBLIC_URL);
  if (noFunction) {
    return `${process.env.PUBLIC_URL}/${path}`;
  }
  return `url(${process.env.PUBLIC_URL}/${path})`;
};
