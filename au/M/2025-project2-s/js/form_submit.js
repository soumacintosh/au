// Description: フォームの送信処理を行うスクリプト

// フォームの送信処理
// 送信ボタンを取得
const submit_btn = document.getElementById("submit_btn");

// 送信ボタンがクリックされた時の処理
submit_btn.addEventListener("click", async (event) => {
	//formの送信をキャンセル
	event.preventDefault();

	// 送信ボタンを無効化
	submit_btn.disabled = true;
	submit_btn.textContent = "送信中...";

	// フォームの送信処理
	const form = document.getElementById("review_form");
	const formData = new FormData();
	formData.append("user_name", form.user_name.value);
	formData.append("review_score", form.review_score.value);
	formData.append("review_text", form.review_text.value);
	formData.append("obj_id", form.obj_id.value);
	formData.append("gid", form.gid.value);

	const url = form.action;
	const response = await fetch(url, {
		method: "POST",
		body: formData,
	});
	const result = await response.json();
	console.log(result);

	// 送信ボタンを有効化
	submit_btn.disabled = false;
	submit_btn.textContent = "送信";

});

