// import { describe, it, expect } from "vitest";
// import { render, screen } from "@testing-library/react";
// import { MemoryRouter } from "react-router-dom";
// import AppRouter from "./routes/AppRouter";

// /**
//  * Helper function
//  * Biar gampang render AppRouter dengan URL tertentu
//  */
// function renderWithRoute(route: string) {
//   return render(
//     <MemoryRouter initialEntries={[route]}>
//       <AppRouter />
//     </MemoryRouter>
//   );
// }

// describe("AppRouter", () => {
//   it("renders Home page on '/' route", async () => {
//     renderWithRoute("/");

//     // karena lazy + suspense, pakai findBy (async)
//     expect(
//       await screen.findByText(/home/i)
//     ).toBeInTheDocument();
//   });

//   it("renders Stats page on '/stats/:name' route", async () => {
//     renderWithRoute("/stats/pikachu");

//     expect(
//       await screen.findByText(/stats/i)
//     ).toBeInTheDocument();
//   });

//   it("renders Comparison page on '/compare' route", async () => {
//     renderWithRoute("/compare");

//     expect(
//       await screen.findByText(/comparison/i)
//     ).toBeInTheDocument();
//   });

//   it("shows spinner while lazy component is loading", () => {
//     renderWithRoute("/");

//     expect(
//       screen.getByTestId("spinner")
//     ).toBeInTheDocument();
//   });
// });
