import { Logger, ParseFilePipeBuilder } from "@nestjs/common";
import { FilesInterceptor } from "@nestjs/platform-express";
import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import { randomUUID } from "node:crypto";
import { Readable } from "node:stream";
import { uploadToCloudinary } from "src/Common";

const extensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};

export interface ProductImageUpload {
    buffer: Buffer;
    mimetype: keyof typeof extensions;
}

export const ProductImagesInterceptor = FilesInterceptor("images", 5, {
    limits: { fileSize: 5 * 1024 * 1024, fields: 6 },
});

export const productImagesPipe = new ParseFilePipeBuilder()
    .addFileTypeValidator({
        fileType: /^image\/(jpeg|png|webp)$/,
        overrideMimeType: true,
        errorMessage: "Product images must be JPEG, PNG, or WebP",
    })
    .build({ fileIsRequired: false });

const logger = new Logger("ProductImages");




export async function saveProductImages<T>(
    images: ProductImageUpload[],
    persist: (imageUrls: string[]) => Promise<T>,
): Promise<T> {
    if (!images.length) return persist([]);

    const uploadedImages: UploadApiResponse[] = [];

    try {
        for (const image of images) {
            uploadedImages.push(await uploadToCloudinary(image));
        }
        return await persist(uploadedImages.map(({ secure_url }) => secure_url));
    } catch (error) {
        logger.error(
            "Could not upload product images",
            error instanceof Error ? error.stack : String(error),
        );
        const cleanup = await Promise.allSettled(uploadedImages.map(({ public_id }) =>
            cloudinary.uploader.destroy(public_id, { resource_type: "image" }),
        ));
        if (cleanup.some(({ status }) => status === "rejected")) {
            logger.warn("Could not remove a product image after a failed save");
        }
        throw error;
    }
}
