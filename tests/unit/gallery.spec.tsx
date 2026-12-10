import { expect, test } from "@playwright/test";
import { renderToStaticMarkup } from "react-dom/server";
import { Gallery } from "../../invitations/shared/Gallery";
import { demo } from "../../invitations/templates/the-eternal/demo";

test("gallery accepts empty and single-image invitations",()=>{
  expect(renderToStaticMarkup(<Gallery images={[]}>{()=>{ throw Error("Empty gallery rendered"); }}</Gallery>)).toBe("");
  expect(renderToStaticMarkup(<Gallery images={[demo.cover]}>{({index,photo})=><span>{index}: {photo.alt}</span>}</Gallery>))
    .toContain(`0: ${demo.cover.alt}`);
});
