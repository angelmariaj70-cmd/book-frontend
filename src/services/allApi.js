import { commonApi } from "./commonApi";
import { serverurl } from "./serverUrl";

// Register API
export const registerApi = async (reqBody) => {
  return await commonApi(
    "POST",
    `${serverurl}/api/register`,
    reqBody
  );
};

// Login API
export const loginApi = async (reqBody) => {
  return await commonApi(
    "POST",
    `${serverurl}/api/login`,
    reqBody
  );
};
export const googleloginApi = async (reqBody) => {
  return await commonApi(
    "POST",
    `${serverurl}/api/googlelogin`,
    reqBody
  );
};
//add book -api
export const addBookApi = async (reqBody,reqHeader) => {
  return await commonApi(
    "POST",
    `${serverurl}/api/addBook`,
    reqBody,reqHeader
  );
};
export const viewAllBookApi = async (searchKey,reqHeader) => {
  return await commonApi(
    "GET",
    `${serverurl}/api/viewBooks?search=${searchKey}`,
    "",reqHeader
  );
};
export const viewHomeBookApi = async () => {
  return await commonApi(
    "GET",
    `${serverurl}/api/homeBooks`,
    "",""
  );
};
export const getBookApi = async (id, reqHeader) => {
  return await commonApi(
    "GET",
    `${serverurl}/api/GetaBooks/${id}`, 
    "",
    reqHeader
  );
};
export const updateUserProfile = async (id, reqHeader) => {
  return await commonApi(
    "PUT",
    `${serverurl}/api/updateProfile/${id}`, 
    "reqBody",
    reqHeader
  );
};
export const getAllBookApi = async ( reqHeader) => {
  return await commonApi(
    "GET",
    `${serverurl}/api/getAllBoooks`, 
    "",
    reqHeader
  );
};
export const getAllUsersApi = async ( reqHeader) => {
  return await commonApi(
    "GET",
    `${serverurl}/api/getAllUsers`, 
    "",
    reqHeader
  );
};
export const deleteBookApi = async (id, reqHeader) => {
  return await commonApi(
    "DELETE ",
    `${serverurl}/api/deleteaBook/${id}`, 
    "",
    reqHeader
  );
};
export const makePaymentApi = async (id, reqBody,reqHeader) => {
  return await commonApi(
    "PUT",
    `${serverurl}/api/makepayment/${id}`, 
    reqBody,
    reqHeader
  );
};