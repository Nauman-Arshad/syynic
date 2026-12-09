import {objectTypes} from './fields'
import {collectionTypes} from './collections'
import {singletonTypes} from './singletons'

export const schemaTypes = [...objectTypes, ...collectionTypes, ...singletonTypes]
