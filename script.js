             // Global variable
             const checkBtn = document.getElementById("check-btn");
             const clearBtn = document.getElementById("clear-btn");
             const input = document.getElementById('user-input');
             const displayResult = document.querySelector("#results-div");
             // checking validity of the phone number 
             const check = () => {
                // required regular expression
                 const Regexp = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;
                //  checcking the phone number validity from the input
                 const inputVlaueCorrected = Regexp.test(input.value.trim());
                 if (inputVlaueCorrected) {
                     displayResult.innerHTML += `<p class="validity" style= "color: green">Valid US number: ${input.value}</p>`;
                     input.value = "";
                     return
                 }if(input.value === ""){
                    alert("Please provide a phone number")
                    return
                 } else {
                     displayResult.innerHTML += `<p class="validity" style= "color: red">Invalid US number: ${input.value}</p>`;
                     input.value = "";
                     return
                 }
             };

             // claer the input and the display of validity....
             const clear = () => {
                 if (confirm('To clean click "OK" if not click "cancel"')) {
                     input.value = "";
                     displayResult.textContent = "";
                 } else{

                 }

             }
             // add event listner
             checkBtn.addEventListener('click', check);
             clearBtn.addEventListener('click', clear)