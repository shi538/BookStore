
export const signup=async(email, password, name) => {
    try {
        const response = await fetch("http://localhost:3001/auth/signup", { 
            method: "POST",
            headers: {
                "Content-Type": "application/json"

            },
            body: JSON.stringify({ email, password, name }),
              
        });
        if (!response.ok) {
            throw new Error("Failed to sign up");
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error("Error during signup:", error);
        throw error; // Re-throw the error for further handling if needed
    }
};

export const login = async (email, password) => {
    try {
        const response = await fetch("http://localhost:3001/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password }),
            credentials: "include",  
        }); 
        if (!response.ok) { 
            throw new Error("Failed to log in");
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error("Error during login:", error);
        throw error; // Re-throw the error for further handling if needed
    }
};

export const checkLoginStatus = async () => {
    try {
        const response = await fetch("http://localhost:3001/auth/check", {
            method: "GET",
            credentials: "include" // Include cookies in the request
        });
        if (!response.ok) {
            throw new Error("Failed to check login status");
        }
        const data = await response.json();
        console.log("userdatais",data);
        return data;

    }   
    catch (error) {
        console.error("Error checking login status:", error);
        throw error; // Re-throw the error for further handling if needed
    }
};


export const destroyLoginStatusFrontend = async () => {
   try{
    const response=await fetch("http://localhost:3001/auth/logout",{
        method:"POST",
        credentials: "include"
    });
    if (!response.ok) {
      throw new Error("Failed to log out");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error destroying login status:", error);
    throw error;
  }
   
}