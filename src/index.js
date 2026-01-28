import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// //Normal
// import Normal from './1.NormalFunction'
// //UseState
// import UseState from './2.useState'
//UseEffect
// import UseEffect from './Hooks/3.useEffect'
// //UseRef
// import UseRef from './Hooks/4.useRef'
// //UseMemo
// import UseMemo from './Hooks/5.useDemo'
// //UseCallBAck
// import UseCallBack from './Hooks/7.useCallback'
//UseContext
// import ContextProvider from './Hooks/8.useContext';
// import UseContext from './Hooks/11.useContext3'
// //UseReducer
// import UseReducer from './Hooks/12.useReducer'
// //UseLayoutEffect
// import Custom from './Hooks/14.CustomHook'
// CustomHook
import CustomHook from './Hooks/useLocalStorage1'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
    {/* <Normal/> */}
    {/* <UseState/> */}
    {/* <UseEffect/> */}
    {/* <UseRef /> */}
    {/* <UseMemo /> */}
    {/* < UseCallBack /> */}
    {/* <ContextProvider>
      <UseContext />
    </ContextProvider> */}
    {/* <UseReducer /> */}
    {/* <UseLayoutEffect /> */}
    <CustomHook />
  </>



);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
