7A
validationRequest(req) is a function  from express-validator that examines whether the incoming request or data satisfies the rules set for the request fields.

if error exist, the request should not continue to authenticate because an invalid data could cause incorrect processing and security issues.

next(err) is called because it sends the error to the error-handling middleware rather than repeating the response code inside every route.

7B
jwt-sign is what generates the token used to authenticate users after login.

The three arguments passed are;
-payload: stores users input
-secret key:  signs the token
-options: specifies the time at which the token would expire

It would fail becasue jwt uses the secret to generate and validate the token but if the secret is changed on the endpoint then the token appears invalid.

7C
This is what receives and processes errors from anywhere in the application.

It needs four so that errors can be routed to errorHandler middleware rather than three and  express ends up seeing it as a normal middleware.

7D
next() is what tells express to continue processing and then move to the next route handler.

if next() is forgotten, then the process stops after information gets printed and the browser keeps loading.

The order matters because express executes middleware as it is registered following the exact order stated.

The logger runs first because the middleware executes the order as registered and since the flow states that the logger is first the it would be executed before the route handler.