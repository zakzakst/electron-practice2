import { execFile } from "node:child_process";

// NOTE: Nodeのバージョンではなくelectronのバージョンが返ってきた。
// exeファイルにしたときに変な挙動になった。
// 現状使わなさそうなので一旦そのまま
export const getNodeVersion = async () => {
  return new Promise<string>((resolve, reject) => {
    execFile(process.execPath, ["--version"], (error, stdout) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(stdout.trim());
    });
  });
};
