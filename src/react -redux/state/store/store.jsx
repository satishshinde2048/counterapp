import { createStore } from 'redux';
import { counterreducer } from '../reducers/counterreducer';

const store=createStore(counterreducer);

export {store};

