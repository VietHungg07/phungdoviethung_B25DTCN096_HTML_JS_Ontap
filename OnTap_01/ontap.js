const STORAGE_KEY = "songs";
//object
let songs = [];
let editingId = null;

let titleInput = document.getElementById("title");
let artistInput = document.getElementById("artist");
let table = document.getElementById("songTable");
//lay du lieu
function loadData() {
    let data = localStorage.getItem(STORAGE_KEY);
    songs = data ? JSON.parse(data) : [];
    renderSongs(songs);
}
//luu
function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
}
//in
function renderSongs(list) {
    table.innerHTML = list.map(song => `
        <tr>
            <td>${song.id}</td>
            <td>${song.title}</td>
            <td>${song.artist}</td>
            <td>
                <button onclick="editSong(${song.id})">Sửa</button>
                <button onclick="deleteSong(${song.id})">Xóa</button>
            </td>
        </tr>
    `).join("");
}
//them
function handleSubmit() {
    let title = titleInput.value.trim();
    let artist = artistInput.value.trim();

    if (!title || !artist) {
        alert("Không được để trống");
        return;
    }
    if (editingId !== null) {
        songs = songs.map(song => {
            if (song.id === editingId) {
                return { ...song, title, artist };
            }
            return song;
        });
        editingId = null;
    } else {
        let newSong = {
            id: songs.length ? songs[songs.length - 1].id + 1 : 1,
            title,
            artist
        };
        songs.push(newSong);
    }
    saveData();
    renderSongs(songs);

    titleInput.value = "";
    artistInput.value = "";
}
//sua
function editSong(id) {
    let song = songs.find(s => s.id === id);
    titleInput.value = song.title;
    artistInput.value = song.artist;
    editingId = id;
}
//xoa
function deleteSong(id) {
    if (!confirm("Bạn có chắc muốn xóa?")) return;
    songs = songs.filter(song => song.id !== id);
    saveData();
    renderSongs(songs);
}
//tim
function searchSong() {
    let keyword = document.getElementById("search").value.toLowerCase();
    let result = songs.filter(song =>
        song.title.toLowerCase().includes(keyword)
    );
    renderSongs(result);
}

loadData();