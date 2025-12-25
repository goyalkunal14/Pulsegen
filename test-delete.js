// Test delete with logged-in user's token

const apiUrl = 'http://localhost:5000';

async function test() {
  try {
    // Login
    console.log('1. Logging in as Kunal...');
    const loginRes = await fetch(`${apiUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'goyalkunal1410@gmail.com',
        password: 'password123'
      })
    });
    
    const loginData = await loginRes.json();
    console.log('Login response status:', loginRes.status);
    console.log('Login response full:', JSON.stringify(loginData, null, 2));
    
    if (!loginData.data || !loginData.data.token) {
      console.error('Login failed:', loginData);
      return;
    }
    
    const token = loginData.data.token;
    const userId = loginData.data.user.id;
    
    console.log('Login response:', loginData);
    console.log('Token:', token.substring(0, 50) + '...');
    console.log('User ID:', userId);
    
    // Get videos
    console.log('\n2. Getting videos...');
    const videosRes = await fetch(`${apiUrl}/api/videos`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const videosData = await videosRes.json();
    console.log('Videos:', videosData.data?.length || 0);
    if (videosData.data?.length > 0) {
      console.log('First video:', videosData.data[0]);
    }
    
    // Try to delete
    if (videosData.data?.length > 0) {
      const videoId = videosData.data[0]._id;
      console.log(`\n3. Deleting video ${videoId}...`);
      const deleteRes = await fetch(`${apiUrl}/api/videos/${videoId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const deleteData = await deleteRes.json();
      console.log('Delete response:', deleteData);
      console.log('Status code:', deleteRes.status);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

test();
