const fs = require("fs");

// Create and write to a file
fs.writeFile("test.txt", "Tayyab", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File created successfully");

    // Append content to a file
    fs.appendFile(
      "test.txt",
      "\nStudying Bs software engineering from Bahria University Islamabad (appended text)",
      (err) => {
        if (err) {
          console.log(err);
        } else {
          console.log("Text appended successfully");

          // Read from a file
          fs.readFile("test.txt", "utf-8", (err, data) => {
            if (err) {
              console.log(err);
            } else {
              console.log("\nOriginal File Content:\n", data);

              // Update file content
              let updatedData = data.replace("Tayyab", "Tayyab Aamir Ali");
              fs.writeFile("test.txt", updatedData, (err) => {
                if (err) {
                  console.log(err);
                } else {
                  console.log("File updated successfully!");

                  // Read again to confirm update
                  fs.readFile("test.txt", "utf-8", (err, newData) => {
                    if (err) {
                      console.log(err);
                    } else {
                      console.log("\nUpdated File Content:\n", newData);
                    }
                  });
                }
              });
            }
          });
        }
      }
    );
  }
});
