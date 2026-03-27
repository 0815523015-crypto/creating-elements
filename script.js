console.log("Script started");

    function start() {
        console.log("click");

        // Creat a heading
        let heading = document.createElement("h1");
    
        heading.innerText = "Attendance";
        heading.style.color = "blue";
        heading.style.textDecoration = "underLine";

        document.body.appendChild(heading);

        
    }