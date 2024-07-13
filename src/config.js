let env = 'prod'

export const config = {
   frontEndBaseUrl : env === 'prod' ? 'http://185.199.53.116:3000/' : 'http://localhost:3000/',
   backEndBaseUrl : env === 'prod' ? 'http://185.199.53.116:5000/' : 'http://localhost:5000/'
}