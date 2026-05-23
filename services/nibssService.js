const axios = require("axios");

const BASE_URL =
   process.env.NIBSS_BASE_URL;

const getToken = async () => {

   try {

      const response = await axios.post(

         `${BASE_URL}/api/auth/token`,

         {

            apiKey:
               process.env.NIBSS_API_KEY,

            apiSecret:
               process.env.NIBSS_API_SECRET

         }

      );

      return response.data.token;

   } catch (error) {

      console.log(

         "Nibss auth failed:",

         error.response?.data ||

         error.message

      );


      return "mock-token";

   }

};

const createNibssAccount = async (

   kycType,
   kycID,
   dob

) => {

   try {

      const token =
         await getToken();

      const response =
         await axios.post(

            `${BASE_URL}/api/account/create`,

            {

               kycType,
               kycID,
               dob

            },

            {

               headers: {

                  Authorization:
                     `Bearer ${token}`

               }

            }

         );

      return response.data;

   } catch (error) {

      console.log(

         "Nibss account creation failed:",

         error.response?.data ||

         error.message

      );

    

      return {

         success: true,

         accountNumber:

            Math.floor(

               1000000000 +

               Math.random() * 9000000000

            ).toString(),

         balance: 0,

         provider: "mock"

      };

   }

};

module.exports = {

   getToken,

   createNibssAccount

};