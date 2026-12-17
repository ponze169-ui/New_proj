var f =document.getElementById("maseg");

if (f) 
  {f.addEventListener("submit", function (e) 
    e.preventDefault();

   { var n=document.getElementById("user_N").value;
    var p=document.getElementById("user_Ph").value;
    var m=document.getElementById("M_from_user").value;
    var msg=document.getElementById("note");

    if (n === "" || p === "" || m === "") 
      {msg.style.color="#f87171";
      msg.textContent="يرجى ملء جميع الحقول قبل إرسال الرسالة.";} 
else 
      {msg.style.color="#eab308";
      msg.textContent="شكراً لك يا " + n + "، تم استلام رسالتك وسنتواصل معك قريباً.";
      f.reset();}
  });
}

