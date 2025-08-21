describe('Delete a Note', () => {
  let accessToken;
  let noteId;

  before(() => {
    // Login and create a note to delete
    cy.request({
      method: 'POST',
      url: 'https://practice.expandtesting.com/notes/api/users/login',
      body: {
        email: 'Marker@test.com',
        password: 'Password123!'
      }
    }).then((res) => {
      expect(res.status).to.eq(200);
      accessToken = res.body.token;

      // Create a note to delete
      cy.request({
        method: 'POST',
        url: 'https://practice.expandtesting.com/notes/api/notes',
        headers: {
          Authorization: `Bearer ${accessToken}`
        },
        body: {
          title: 'Note to be deleted',
          description: 'Temporary note for delete test'
        }
      }).then((res2) => {
        expect(res2.status).to.eq(201);
        noteId = res2.body.data.id;
        cy.log('Created Note ID:', noteId);
      });
    });
  });

  it('Deletes the note and validates its removal', () => {
    // Step 1: DELETE /notes/{id}
    cy.request({
      method: 'DELETE',
      url: `https://practice.expandtesting.com/notes/api/notes/${noteId}`,
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }).then((deleteRes) => {
      // Step 2: Check status 204
      expect(deleteRes.status).to.eq(204);
    });

    // Step 3: Ensure note is gone
    cy.request({
      method: 'GET',
      url: `https://practice.expandtesting.com/notes/api/notes`,
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }).then((getRes) => {
      expect(getRes.status).to.eq(200);
      const allNotes = getRes.body.data;
      const deletedNote = allNotes.find((note) => note.id === noteId);
      expect(deletedNote).to.be.undefined;
    });
  });
});