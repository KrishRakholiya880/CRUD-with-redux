import { createStore } from "redux";

// Actions
export const authUser = (user) => ({
  type: "AUTHENTICATE_USER",
  payload: user,
});
export const logoutUser = () => ({
  type: "LOGOUT_USER",
});

export const showAllProducts = (products) => ({
  type: "SHOW_ALL_PRODUCTS",
  payload: products,
});

export const showSingleProduct = (product) => ({
  type: "SHOW_SINGLE_PRODUCT",
  payload: product,
});

export const setSearchKey = (key) => ({
  type: "SET_SEARCH_KEY",
  payload: key,
});

export const addNewProduct = (product) => ({
  type: "ADD_NEW_PRODUCT",
  payload: product,
});

export const updateProduct = (product) => ({
  type: "UPDATE_PRODUCT",
  payload: product,
});

export const removeProducts = (id) => ({
  type: "REMOVE_PRODUCT",
  payload: id,
});

// Reducer
const initialState = {
  products: [],
  product: null,
  searchKey: "",
  authData: null,
};

const reducers = (state = initialState, action) => {
  switch (action.type) {
    case "AUTHENTICATE_USER":
      return {
        ...state,
        authData: action.payload,
      };
    case "LOGOUT_USER":
      return {
        ...state,
        authData: null,
      };
    case "SHOW_ALL_PRODUCTS":
      return {
        ...state,
        products: [...state.products, ...action.payload],
      };
    case "SHOW_SINGLE_PRODUCT":
      return {
        ...state,
        product: action.payload,
      };
    case "SET_SEARCH_KEY":
      return {
        ...state,
        searchKey: action.payload,
      };
    case "ADD_NEW_PRODUCT":
      return {
        ...state,
        products: [action.payload, ...state.products],
      };
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      };
    case "REMOVE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((item) => item.id !== action.payload),
      };

    default:
      return state;
  }
};

export const store = createStore(reducers);
