// is.gd via JSONP: no API key, and no CORS problems in the browser.
export function shorten(longUrl, alias = '') {
  return new Promise((resolve, reject) => {
    const name = `linkly_${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
    const script = document.createElement('script');
    const finish = (fn, value) => {
      clearTimeout(timer);
      script.remove();
      window[name] = () => delete window[name]; // absorbs a late reply
      fn(value);
    };
    const fail = (msg) => finish(reject, new Error(msg));
    const timer = setTimeout(() => fail('is.gd took too long. Try again.'), 10000);
    window[name] = (data) =>
      data.shorturl
        ? finish(resolve, data.shorturl)
        : fail(data.errormessage || 'is.gd could not shorten that link.');
    script.onerror = () => fail('Could not reach is.gd. Check your connection or ad blocker.');
    script.src = `https://is.gd/create.php?format=json&callback=${name}&logstats=1&url=${encodeURIComponent(longUrl)}${alias ? `&shorturl=${encodeURIComponent(alias)}` : ''}`;
    document.body.appendChild(script);
  });
}
