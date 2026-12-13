const clearCachedHtml = async () => {
  try {
    await caches?.delete?.('desktop-html-cache');
    await caches?.delete?.('mobile-html-cache');
  } catch (e) {}
};

export default clearCachedHtml;
