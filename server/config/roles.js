const AccessControl = require('accesscontrol');

const allRights = {
    'create:any': ['*'],
    'read:any': ['*'],
    'update:any': ['*'],
    'delete:any': ['*'],
}


let grantObject = {
    admin: {
        //test: allRights
        profile: allRights,
        categories: allRights,
        articles: allRights
    },
    user: {
        //test: {
        //  'read:any': ['*']
        //}
        profile: {
            'read:own': ['*', '!password', '!role'],
            'update:own': ['*', '!password', '!role']
        },
        articles: {
            'read:any': ['*'],
        }

    }
}



const roles = new AccessControl(grantObject);



module.exports = {
    roles,
    grantObject
}