function appendValue(value) {
  document.getElementById("result").value += value;
}

function clearResult() {
  document.getElementById("result").value = "";
}

function deleteLast() {
  let res = document.getElementById("result").value;
  document.getElementById("result").value = res.slice(0, -1);
}

function calculateResult() {
  try {
    let res = document.getElementById("result").value;
    document.getElementById("result").value = eval(res);
  } catch (e) {
    document.getElementById("result").value = "خطأ";
  }
}