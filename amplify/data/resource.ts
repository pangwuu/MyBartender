import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  Bar: a
    .model({
      name: a.string().required(),
      address: a.string().required(),
      latitude: a.float().required(),
      longitude: a.float().required(),
      phone: a.string(),
      website: a.string(),
      hours: a.string(),
      priceTier: a.string(),
      externalRating: a.float(),
      vibeTags: a.string().array(),
      cocktails: a.hasMany('Cocktail', 'barId'),
    })
    .authorization((allow) => [allow.publicApiKey().to(['read']), allow.authenticated()]),

  Cocktail: a
    .model({
      name: a.string().required(),
      type: a.enum(['STANDARD', 'SPECIAL']),
      description: a.string(),
      ingredients: a.string().array(),
      price: a.float(),
      photoUrl: a.string(),
      barId: a.id().required(),
      bar: a.belongsTo('Bar', 'barId'),
      reviews: a.hasMany('Review', 'cocktailId'),
    })
    .authorization((allow) => [allow.publicApiKey().to(['read']), allow.authenticated()]),

  Review: a
    .model({
      rating: a.integer().required(),
      text: a.string().required(),
      userId: a.string().required(),
      cocktailId: a.id().required(),
      cocktail: a.belongsTo('Cocktail', 'cocktailId'),
    })
    .authorization((allow) => [allow.publicApiKey().to(['read']), allow.authenticated()]),

  UserFavorite: a
    .model({
      userId: a.string().required(),
      targetId: a.string().required(),
      targetType: a.enum(['BAR', 'COCKTAIL']),
    })
    .authorization((allow) => [allow.owner()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});
