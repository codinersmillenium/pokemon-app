import * as fs from 'fs';
import * as https from 'https';
import * as http from 'http';
import { join } from 'path';

/**
 * Downloads a file from a URL to a destination path.
 * @param url The URL of the file to download.
 * @param destinationPath The local path to save the file.
 * @returns A Promise that resolves when the download is complete.
 */
export function downloadFile(url: string, destinationPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destinationPath);
    const request = url.startsWith('https') ? https.get(url, onResponse) : http.get(url, onResponse);

    function onResponse(response) {
      response.pipe(file);
      file.on('finish', () => {
        file.close(); // Close the stream
        resolve();
      });
    }

    request.on('error', (err) => {
      fs.unlink(destinationPath, () => {
        // Delete the file if an error occurs
        reject(err.message);
      });
    });

    file.on('error', (err) => {
      reject(err.message);
    });
  });
}