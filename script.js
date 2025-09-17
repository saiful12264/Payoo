document.getElementById('log-in').
addEventListener('click',function(event){
    event.preventDefault();
    const mobile = 1234567890;
    const pin = 1234;

    const mobileNumber = document.getElementById('mobile-number');
    const mobileNumberValue = parseInt(mobileNumber.value);

    const pinNumber = document.getElementById('pin-number');

    const pinNumberValue = parseInt(pinNumber.value);


    console.log(mobileNumberValue,pinNumberValue);

    if(mobileNumberValue === mobile  && pinNumberValue===pin)
    {
       window.location.href ="./main.html"
    }
    else
    {
        alert("Invalid");
    }


})