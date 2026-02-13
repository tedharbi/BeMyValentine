let noClickCounter = 0;

function showMessage(response) {
    if (response === "No") {
        // Increment counter
        noClickCounter++;
        
        // Grow the Yes button
        const yesButton = document.getElementById("yesButton");
        const newSize = 26 + (noClickCounter * 10); // Increase font size by 10px each click
        yesButton.style.fontSize = newSize + "px";
        yesButton.style.padding = (10 + noClickCounter * 5) + "px " + (30 + noClickCounter * 10) + "px";
        
        // Font styling for 'No' response
        const noMessage = document.getElementById("question");
        noMessage.style.fontFamily = "Arial";
        noMessage.style.fontSize = "50px";
        noMessage.style.fontWeight = "normal";

        // Other actions for 'No' response
        const noButton = document.getElementById("no-button");
        const container = document.querySelector(".container");
        const maxWidth = window.innerWidth - noButton.offsetWidth;
        const maxHeight = window.innerHeight - noButton.offsetHeight;

        // Set button position to absolute
        noButton.style.position = "absolute";

        // Change image source to "gun.gif"
        document.querySelector(".image-left").src = "punchycat.gif";
        document.querySelector(".image-right").src = "punchycat.gif";

        // Generate random coordinates within the visible container
        const randomX = Math.max(0, Math.floor(Math.random() * maxWidth));
        const randomY = Math.max(0, Math.floor(Math.random() * maxHeight));

        // Apply new coordinates to the button
        noButton.style.left = randomX + "px";
        noButton.style.top = randomY + "px";

        // Update text content and hide name message
        if (noClickCounter >= 10) {
            noMessage.textContent = "PLEASE SAY YES";
        } else if (noClickCounter >= 5) {
            noMessage.textContent = "Just say YES";
        } else {
            noMessage.textContent = "'No' is not a valid answer:p";
        }
        document.getElementById("name").style.display = "none";

        // Optional: You can also add a timeout to reset the position after a few seconds
    }

    if (response === "Yes") {
        // Remove images
        document.querySelector(".image-left").remove();
        document.querySelector(".image-right").remove();
        
        // Remove buttons
        document.getElementById("no-button").remove();
        document.getElementById("yesButton").remove();
        
        // Remove name
        document.getElementById("name").remove();
        
        // Update container to two-section layout
        const container = document.querySelector(".container");
        container.style.flexDirection = "row";
        container.style.justifyContent = "space-between";
        container.style.alignItems = "center";
        container.style.gap = "40px";
        container.style.padding = "0 40px";
        
        // Clear main prompt and rebuild with two sections
        const mainPrompt = document.querySelector(".Mainprompt");
        mainPrompt.style.display = "flex";
        mainPrompt.style.flexDirection = "row";
        mainPrompt.style.width = "100%";
        mainPrompt.style.gap = "40px";
        mainPrompt.style.alignItems = "center";
        mainPrompt.style.justifyContent = "space-between";
        
        // Create left section with Spotify embed
        const leftSection = document.createElement("div");
        leftSection.style.flex = "1";
        leftSection.style.display = "flex";
        leftSection.style.justifyContent = "center";
        leftSection.style.alignItems = "center";
        
        // Create div for Spotify embed
        const embedDiv = document.createElement("div");
        embedDiv.id = "embed-iframe";
        embedDiv.style.width = "100%";
        embedDiv.style.height = "352px";
        leftSection.appendChild(embedDiv);
        
        // Initialize Spotify iframe API
        if (window.onSpotifyIframeApiReady) {
            // API already loaded
            initializeSpotifyEmbed();
        } else {
            // Wait for API to load
            window.onSpotifyIframeApiReady = (IFrameAPI) => {
                const element = document.getElementById('embed-iframe');
                const options = {
                    uri: 'spotify:track:542wf6Z2oC3DWUcTNEJvHd',
                    width: '100%',
                    height: '352'
                };
                const callback = (EmbedController) => {
                    // Autoplay the track
                    EmbedController.play();
                };
                IFrameAPI.createController(element, options, callback);
            };
        }
        
        // Create right section with enlarged messages
        const rightSection = document.createElement("div");
        rightSection.style.flex = "1";
        rightSection.style.display = "flex";
        rightSection.style.flexDirection = "column";
        rightSection.style.justifyContent = "center";
        rightSection.style.alignItems = "center";
        rightSection.style.textAlign = "center";
        
        // Add text messages to right section
        const yesMessage = document.getElementById("question");
        yesMessage.textContent = "YESSSSSS!";
        yesMessage.style.fontSize = "90px";
        yesMessage.style.fontWeight = "700";
        yesMessage.style.marginBottom = "20px";
        
        const additionalMessage = document.getElementById("additional-message");
        additionalMessage.textContent = "I knew you would say 'Yes'! :))";
        additionalMessage.style.display = "block";
        additionalMessage.style.fontSize = "50px";
        additionalMessage.style.marginBottom = "10px";
        
        const additionalMessage2 = document.getElementById("additional-message2");
        additionalMessage2.textContent = "see u later alligator :D";
        additionalMessage2.style.display = "block";
        additionalMessage2.style.fontSize = "45px";
        
        rightSection.appendChild(yesMessage);
        rightSection.appendChild(additionalMessage);
        rightSection.appendChild(additionalMessage2);
        
        // Clear and rebuild mainPrompt
        mainPrompt.innerHTML = "";
        mainPrompt.appendChild(leftSection);
        mainPrompt.appendChild(rightSection);
    }
}
