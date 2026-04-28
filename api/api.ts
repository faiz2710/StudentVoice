const BASE_URL = "http://172.16.0.96:8000/api";

export interface Post {
  id: number;
  photo: string;
  caption: string;
  tagline: string;
  tag_kategori: string;
  likes_count: number;
  repost_count: number;
  tag_location: string;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse {
  current_page: number;
  data: Post[];
  last_page: number;
  next_page_url: string | null;
  prev_page_url: string | null;
  total: number;
}

// ─── GET semua post ───────────────────────────────────────────────
export async function getPosts(page = 1): Promise<PaginatedResponse> {
  const response = await fetch(`${BASE_URL}/post?page=${page}`);

  if (!response.ok) {
    throw new Error(`Gagal mengambil data: ${response.status}`);
  }

  return response.json();
}

// ─── POST buat post baru (pakai FormData karena ada foto) ─────────
export interface CreatePostPayload {
  photo: {
    uri: string;
    name: string;
    type: string;
  } | null;
  caption: string;
  tagline: string;
  tag_kategori: string;
  tag_location: string;
}

export async function createPost(payload: CreatePostPayload): Promise<Post> {
  const formData = new FormData();

  if (payload.photo) {
    formData.append("photo", {
      uri: payload.photo.uri,
      name: payload.photo.name,
      type: payload.photo.type,
    } as any);
  }

  formData.append("caption", payload.caption);
  formData.append("tagline", payload.tagline);
  formData.append("tag_kategori", payload.tag_kategori);
  formData.append("tag_location", payload.tag_location);

  const response = await fetch(`${BASE_URL}/post`, {
    method: "POST",
    headers: {
      "Content-Type": "multipart/form-data",
      Accept: "application/json",
    },
    body: formData,
  });

  const json = await response.json();

  if (!response.ok) {
    // Laravel biasanya return { message, errors } kalau validasi gagal
    throw { status: response.status, errors: json.errors, message: json.message };
  }

  return json;
}