function calcebill()
{
    var unitprice = document.getElementById("unitprice").value;
    var totalunit = document.getElementById("totalunit").value;
    var totalbill = parseInt(unitprice)*parseInt(totalunit)
    alert("Your Total Bill: "+totalbill+"tk");
}

function swap()
{
    var unitprice = document.getElementById("unitprice").value;
    var totalunit = document.getElementById("totalunit").value;
    a=unitprice;
    b=totalunit;
    document.getElementById("unitprice").value=b;
    document.getElementById("totalunit").value=a;
}