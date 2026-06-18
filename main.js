/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadContact)\n/* harmony export */ });\nfunction loadContact() {\n  const content = document.getElementById(\"content\");\n\n  const contactContainer = document.createElement(\"div\");\n\n  const heading = document.createElement(\"h1\");\n  heading.textContent = \"Contact Us\";\n\n  const phone = document.createElement(\"p\");\n  phone.textContent = \"📞 +91 9876543210\";\n\n  const email = document.createElement(\"p\");\n  email.textContent = \"📧 yashrestaurant@gmail.com\";\n\n  const address = document.createElement(\"p\");\n  address.textContent = \"📍 Mumbai, Maharashtra\";\n\n  contactContainer.appendChild(heading);\n  contactContainer.appendChild(phone);\n  contactContainer.appendChild(email);\n  contactContainer.appendChild(address);\n\n  content.appendChild(contactContainer);\n}\n\n//# sourceURL=webpack://restaurant-page/./src/contact.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadHome)\n/* harmony export */ });\nfunction loadHome() {\n  const content = document.getElementById(\"content\");\n\n  const homeContainer = document.createElement(\"div\");\n\n  const heading = document.createElement(\"h1\");\n  heading.textContent = \"Yash's Restaurant\";\n\n  const description = document.createElement(\"p\");\n  description.textContent =\n    \"Welcome to the best restaurant in town. Fresh food, great ambience, and excellent service.\";\n\n  const hours = document.createElement(\"p\");\n  hours.textContent = \"Open Daily: 10 AM - 11 PM\";\n\n\n\n  homeContainer.appendChild(heading);\n  homeContainer.appendChild(description);\n  homeContainer.appendChild(hours);\n\n  content.appendChild(homeContainer);\n}\n\n//# sourceURL=webpack://restaurant-page/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home */ \"./src/home.js\");\n/* harmony import */ var _menu__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu */ \"./src/menu.js\");\n/* harmony import */ var _contact__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact */ \"./src/contact.js\");\n\n\n\n\nfunction clearContent() {\n  const content = document.getElementById(\"content\");\n  content.textContent = \"\";\n}\n\nconst homeBtn = document.getElementById(\"home-btn\");\nconst menuBtn = document.getElementById(\"menu-btn\");\nconst contactBtn = document.getElementById(\"contact-btn\");\n\nhomeBtn.addEventListener(\"click\", () => {\n  clearContent();\n  (0,_home__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n});\n\nmenuBtn.addEventListener(\"click\", () => {\n  clearContent();\n  (0,_menu__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n});\n\ncontactBtn.addEventListener(\"click\", () => {\n  clearContent();\n  (0,_contact__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\n});\n\n(0,_home__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadMenu)\n/* harmony export */ });\nfunction loadMenu() {\n  const content = document.getElementById(\"content\");\n\n  const menuContainer = document.createElement(\"div\");\n\n  const heading = document.createElement(\"h1\");\n  heading.textContent = \"Menu\";\n\n  const item1 = document.createElement(\"p\");\n  item1.textContent = \"🍕 Margherita Pizza - ₹299\";\n\n  const item2 = document.createElement(\"p\");\n  item2.textContent = \"🍔 Veg Burger - ₹199\";\n\n  const item3 = document.createElement(\"p\");\n  item3.textContent = \"🥤 Cold Coffee - ₹149\";\n\n  menuContainer.appendChild(heading);\n  menuContainer.appendChild(item1);\n  menuContainer.appendChild(item2);\n  menuContainer.appendChild(item3);\n\n  content.appendChild(menuContainer);\n}\n\n//# sourceURL=webpack://restaurant-page/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;