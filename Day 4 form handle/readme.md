#Form data handling using post method
-This example demonstrates how to handle form data submitted via the POST method in a web application.

#ejs
- ejs is used as the templating engine to render HTML pages.

#morgan
- morgan is a middleware for logging HTTP requests and responses.

#to view req.body
- body-parser middleware is used to parse incoming request bodies in a middleware before your handlers, available under the req.body property.

#views
- The views directory contains EJS templates for rendering HTML pages.

#public
- The public directory serves static files such as CSS, JavaScript, and images.

#routes
- The routes directory contains route definitions for handling different HTTP requests.

#middleware
- Middleware functions are used to process requests and responses, such as logging and parsing request bodies.
req,res,next 
- next() is called to pass control to the next middleware function in the stack.
- If next() is not called, the request will be left hanging and the client will not receive a response.
- In this example, next() is used in the logging middleware to ensure that after logging the request, the control is passed to the next middleware or route handler.


