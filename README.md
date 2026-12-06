# ELEC 3 – Node.js

- **Name:** Ian Gabriel S. Derilo
- **Section:** IV-BSIT-B
- **Course:** ELEC 3 – Node.js
- **Instructor:** Carl Gustaf Patrik B. Ferrer

## Activities

| Activity | Description | Folder | How to run |
| --- | --- | --- | --- |
| N1: Project Setup and Package Management | Sets up a project with npm, using dayjs as a dependency and nodemon as a dev dependency | [set1/n1-setup](set1/n1-setup) | `cd set1/n1-setup` then `npm install` then `npm start` |
| N2: Modular Calculator | A calculator split into operations and formatter modules that reads the operation and numbers from the command line | [set1/n2-calculator](set1/n2-calculator) | `cd set1/n2-calculator` then `node index.js add 6 9` |
| N3: File Manager with fs and path | Creates, reads, updates, deletes and lists text files inside a files folder | [set1/n3-file-manager](set1/n3-file-manager) | `cd set1/n3-file-manager` then `node index.js create notes.txt "halu mabuhey"` |
| N4: Basic HTTP Server | A web server built with the http module that shows home, about and contact pages and a 404 page | [set2/n4-server](set2/n4-server) | `cd set2/n4-server` then `node index.js` and open `http://localhost:8000` |
| N5: REST-style API | An API for students with GET, POST, PUT and DELETE, using JSON | [set2/n5-api](set2/n5-api) | `cd set2/n5-api` then `node index.js` |
| N6: Middleware and API Testing | The N5 API with a logger middleware and a JSON header middleware | [set2/n6-middleware](set2/n6-middleware) | `cd set2/n6-middleware` then `node index.js` |

## Screenshots

### N1: Project Setup and Package Management
![N1 versions](set1/n1-setup/screenshots/n1_versions.png)
![N1 package.json](set1/n1-setup/screenshots/n1_package_json.png)
![N1 npm start](set1/n1-setup/screenshots/n1_npm_start.png)

### N2: Modular Calculator
![N2 operations and errors](set1/n2-calculator/screenshots/n2_operations_and_errors.png)

### N3: File Manager
![N3 create text files](set1/n3-file-manager/screenshots/n3_create_txt_files.png)
![N3 read](set1/n3-file-manager/screenshots/n3_read.png)
![N3 update](set1/n3-file-manager/screenshots/n3_update.png)
![N3 delete](set1/n3-file-manager/screenshots/n3_delete.png)
![N3 list](set1/n3-file-manager/screenshots/n3_list.png)

### N4: Basic HTTP Server
![N4 home](set2/n4-server/screenshots/n4_home.png)
![N4 about](set2/n4-server/screenshots/n4_about.png)
![N4 contact](set2/n4-server/screenshots/n4_contact.png)
![N4 not found](set2/n4-server/screenshots/n4_not_found.png)

### N5: REST-style API
![N5 screenshot](set2/n5-api/screenshots/n5_screenshot.png)

### N6: Middleware and API Testing
![N6 get all](set2/n6-middleware/screenshots/n6_get_all.png)
![N6 get one](set2/n6-middleware/screenshots/n6_get_one.png)
![N6 post](set2/n6-middleware/screenshots/n6_add.png)
![N6 put](set2/n6-middleware/screenshots/n6_update.png)
![N6 delete](set2/n6-middleware/screenshots/n6_delete.png)
![N6 logger](set2/n6-middleware/screenshots/n6_logs.png)