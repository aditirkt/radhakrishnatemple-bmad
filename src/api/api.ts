// Using generics to fix the unsafe Promise<any> return in src/api/api.ts

// Assuming the original function might look something like:
/*
export async function fetchData(endpoint: string): Promise<any> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data; // This is the unsafe return
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
}
*/

// Fixed version with generic type parameter:
export async function fetchData<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || ''}/${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data as T; // Use type assertion to make TypeScript happy
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
}

// Example usage:
// interface UserData {
//   id: number;
//   name: string;
//   email: string;
// }
//
// const getUser = async (id: number): Promise<UserData> => {
//   return fetchData<UserData>(`users/${id}`);
// };
