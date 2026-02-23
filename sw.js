const CACHE_NAME = 'stashio-v1';

// অ্যাপ ইন্সটল হওয়ার সময় শুধু দরকারি ফাইলগুলো ক্যাশ করবে
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll([
                './',
                './index.html',
                './manifest.json'
            ]);
        })
    );
});

// আপনার ১০০+ পেজ অটোমেটিক ক্যাশ করার স্মার্ট সিস্টেম (Dynamic Caching)
self.addEventListener('fetch', event => {
    // শুধুমাত্র GET রিকোয়েস্টগুলো ক্যাশ করবে
    if (event.request.method !== 'GET') return;

    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            // যদি আগে থেকে সেভ করা থাকে, তবে অফলাইন থেকে দেখাবে
            if (cachedResponse) {
                return cachedResponse; 
            }
            // সেভ করা না থাকলে ইন্টারনেট থেকে লোড করবে এবং সাথে সাথে অফলাইনের জন্য সেভ করে রাখবে
            return fetch(event.request).then(networkResponse => {
                return caches.open(CACHE_NAME).then(cache => {
                    cache.put(event.request, networkResponse.clone());
                    return networkResponse;
                });
            });
        }).catch(() => {
            // ইন্টারনেট না থাকলে এবং ক্যাশ না থাকলে কী হবে (চাইলে এখানে একটি offline.html দেখাতে পারেন)
            console.log('You are offline and the page is not cached yet.');
        })
    );
});
