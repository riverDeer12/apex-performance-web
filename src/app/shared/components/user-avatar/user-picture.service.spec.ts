import { UserPictureService, initialsOf } from "./user-picture.service";
import { environment } from "../../../../environments/environment";

describe("user pictures", () => {
  it("makes up to two initials of a name", () => {
    expect(initialsOf("ana marić")).toBe("AM");
    expect(initialsOf("  Ivo   Ivić Horvat ")).toBe("II");
    expect(initialsOf("Petra")).toBe("P");
  });

  it("shows a question mark without a name", () => {
    expect(initialsOf("")).toBe("?");
    expect(initialsOf("   ")).toBe("?");
    expect(initialsOf(null)).toBe("?");
  });

  it("puts relative picture links under the API address and leaves full links", () => {
    const api = environment.apiUrl.replace(/\/$/, "");

    expect(UserPictureService.url("users/1/picture?v=2")).toBe(`${api}/users/1/picture?v=2`);
    expect(UserPictureService.url("/users/1/picture")).toBe(`${api}/users/1/picture`);
    expect(UserPictureService.url("https://example.com/p.jpg")).toBe("https://example.com/p.jpg");
  });
});
