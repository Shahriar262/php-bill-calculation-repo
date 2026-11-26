const postData = document.getElementById("send-data");

postData.addEventListener("click", () => {
  fetch("practice.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: "Shahriar",
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
    });
});
