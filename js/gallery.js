function upDate(previewPic){
  console.log("upDate triggered");
  console.log("previewPic element:", previewPic);
  console.log("previewPic.src:", previewPic.src);
  console.log("previewPic.alt:", previewPic.alt);

  var imageDiv = document.getElementById('image');
  if (!imageDiv) {
    console.error("Element with id 'image' not found.");
    return;
  }

  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

  imageDiv.textContent = previewPic.alt || "";
}

function unDo(){
  console.log("unDo triggered");

  var imageDiv = document.getElementById('image');
  if (!imageDiv) {
    console.error("Element with id 'image' not found.");
    return;
  }

  imageDiv.style.backgroundImage = "url('')";

  imageDiv.textContent = "Hover over an image below to display here.";
}

function addTabFocus() {
  console.log("addTabFocus() called on load — adding tabindex to preview images.");

  var thumbs = document.querySelectorAll('img.preview');
  for (var i = 0; i < thumbs.length; i++) {
    var img = thumbs[i];
    img.setAttribute('tabindex', '0');
    img.setAttribute('tabfocus', 'true');
    console.log("Added tabindex and tabfocus to image index", i, "src:", img.src);
  }
}

window.addEventListener('load', addTabFocus);
