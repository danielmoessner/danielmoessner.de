export const cleanLink = (url: string) => {
  let u = url.replace("https://", "");
  u = u.replace("http://", "");
  u = u.replace("www.", "");
  u = u.replace(/\/$/, "");
  return u;
};
