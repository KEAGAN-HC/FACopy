// Debug helper: log the JWT token from localStorage
export function debugTokenLocalStorage() {
  const token = localStorage.getItem('fitlife_token');
  /*
    const token = localStorage.getItem('fitlife_token');
    // eslint-disable-next-line no-console
    console.log('DEBUG JWT TOKEN (localStorage)', JSON.stringify(token), token);
    if (typeof token === 'string') {
      console.log('Token length:', token.length);
      console.log('Token starts with:', token.slice(0, 20));
      console.log('Token ends with:', token.slice(-20));
      console.log('Token has spaces:', /\s/.test(token));
    }
    return token;
  */
}
