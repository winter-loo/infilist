# infilist

## X API Demo

See [official demo](https://github.com/xdevplatform/samples)


### get my X likes

go to [X developer portal](https://developer.x.com/en/portal/dashboard) to generate **Keys and tokens** and setup **User authentication**. Then use those information for following commands:

```bash
export BEARER_TOKEN=xxx

curl --request GET \
  --url https://api.x.com/2/users/by/username/winter_loo \
  --header 'Authorization: Bearer $BEARER_TOKEN'
```
output:
```
  {"data":{"id":"1644056931403988992","name":"David Lu","username":"winter_loo"}}
```

```bash
export CLIENT_ID=xxx
export CLIENT_SECRET=xxx
export USER_ID=xxx
# set in X developer portal, see [auth_callback.png](./auth_callback.png)
export REDIRECT_URI=xxx

pnpm add @xdevplatform/xdk
node users/like/get_liked_posts.js
```

See [api_log/get_my_likes.txt](./api_log/get_my_likes.txt) for a rate limit error.

See [official api doc](https://docs.x.com/x-api/users/get-liked-posts)