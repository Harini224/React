## Namaste React Course by Akshay Saini

# _Episode 01 - Inception_

## Theory :

- What is `Emmet`? emmet is a web developer toolkit and plugin used to write HTML, XML, and CSS code
much faster by using shortcuts. (like typing ! for html boilerplate).
- What is `CDN`? Why do we `use` it?
A content delivery network (CDN) is a geographically distributed group of servers that caches content close to end users. A CDN allows for the quick transfer of assets needed for loading Internet content, including HTML pages, JavaScript files, stylesheets, images, and videos.

Why Do We Use a CDN?
• `Faster Load Times & Lower Latency` - keeping the websites(files) in a server closer to us to reduce network delays
• `Reduced Origin Server Load` - since edge servers handles most of the request by giving cached data, there are fewer hits to the main server.
• `Lower Bandwidth Costs` - Offloading traffic to a CDN network means your primary web host transfers less raw data directly to visitors, which can significantly lower hosting bills.
• `Better Uptime and Reliability` - Distributed edge networks provide built-in redundancy. If a server or data center goes offline, traffic is automatically rerouted to another healthy location.
• `Enhanced Security` -  CDNs act as a protective barrier. They help mitigate Distributed Denial of Service (DDoS) attacks, filter malicious traffic, and manage SSL/TLS security certificates.

- Why is `React known as React`? React is called React because its core design allows the user interface to automatically "react" and re-render when application data, state, or property (props) changes.

- What is `crossorigin in script tag`? `The crossorigin attribute on a <script> tag tells the browser how to handle Cross-Origin Resource Sharing (CORS) when loading a script file hosted on a different domain.  JavaScript module scripts (type="module") always use CORS by default.`
- What is difference between `React and ReactDOM`? React is the platform-independent core library that handles the logic, state, and component structure of your application, while ReactDOM is the web-specific companion package responsible for taking that structure and rendering it into a web browser's DOM.
- What is difference between `react.development.js` and `react.production.js` files via CDN? The core difference between these two files is that react.development.js is built for the developer's debugging experience, while react.production.min.js is optimized strictly for end-user performance and speed.

## Coding :

- Set up all the `tools in your laptop`
  - `VS Code`
  - `Chrome`
  - `Extensions of Chrome`
- Create a `new Git repo`
- Build your `first Hello World` program using,
  - Using `just HTML`
  - Using `JS to manipulate the DOM`
  - Using `React`
    - use `CDN Links`
    - Create `an Element`
    - Create `nested React Elements`
    - Use `root.render`
- `Push code to Github` (Theory as well as code)
- Learn about `Arrow Functions` before the next class

## References:

- https://beta.reactjs.org/apis/react/createElement
- https://www.youtube.com/watch?v=IrHmpdORLu8
