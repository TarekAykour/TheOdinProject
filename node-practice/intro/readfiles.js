const fs = require('node:fs');





const content = 'joemmoma1'

fs.writeFile('./file.rft', content, err => {
    if (err) {
      console.error(err);
    } else {
      // file written successfully
    }
  });


  fs.readFile('./file.rft', 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log(data);
  });