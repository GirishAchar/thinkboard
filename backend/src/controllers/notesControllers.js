import Note from "../models/Note.js";

export async function getAllNotes(_, res)  {
   try {
    const notes =await Note.find().sort({createdAt:-1});
    res.status(200).json(notes);

   } catch (error) {
    console.error("Error cought",error);
    res.status(500).json({message:"Internal Server Error"});
    
   }
 };


export async function getNotebyId(req, res) {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json(note); // ✅ Always include status code before sending response
  } catch (error) {
    console.error("Error caught in finding note:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}


 export async function createNotes(req, res)  {
  try {
    const {title,content} = req.body;
    const note = new Note({title, content})

    const savedNote = await note.save()
    res.status(201).json({savedNote});
    
  } catch (error) {
    console.error("Error cought in createnote",error);
    res.status(500).json({message:"Internal Server Error"});
    
  }
   
 };

export async function updateNotes(req, res) {
  try {
    const { title, content } = req.body;

    // Validate input
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    // Find and update the note by ID
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true } // returns the updated note
    );

    // If no note found
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    // Success response
    res.status(200).json({
      message: "Note updated successfully",
      note: updatedNote,
    });
  } catch (error) {
    console.error("Error caught in updateNote:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}


export async function deleteNotes(req,res){
  try {
    const deletedNotes = await Note.findByIdAndDelete(req.params.id)
    if(!deletedNotes){
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({message:"notes deleted successfullly!"})
  } catch (error) {
    console.error("Error caught in deleteNote:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

