import axios from 'axios';
import { iran_states } from './data.js';  
import fs from 'fs/promises';
(async () => {  
    const final = [];
    for (const state of iran_states) {  
        try {  
            const res = await axios.get(`https://www.iran-locations-api.ir/api/v1/fa/cities?state=${state.name}`);  
            console.log();  
            final.push([ state.name , res.data[0].cities])
        } catch (err) {  
            console.error(err); // Use console.error for better error visibility  
        }  
    }  

    try {  
        await fs.writeFile('cities_data.json', JSON.stringify(final, null, 2)); 
        console.log('Data saved to cities_data.json successfully!');  
    } catch (writeErr) {  
        console.error('Error writing to file:', writeErr);  
    }  
})();  